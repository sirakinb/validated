"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/signin");
  }
  return session.user;
}

export async function createConversation(formData: FormData) {
  const user = await requireUser();
  const subject = String(formData.get("subject") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!subject || !message) {
    return;
  }

  await prisma.conversation.create({
    data: {
      subject,
      userId: user.id,
      messages: {
        create: [
          {
            content: message,
            sender: "USER",
          },
        ],
      },
    },
  });

  revalidatePath("/dashboard/chat");
}

export async function sendMessage(formData: FormData) {
  const user = await requireUser();
  const conversationId = String(formData.get("conversationId") || "");
  const message = String(formData.get("message") || "").trim();

  if (!conversationId || !message) {
    return;
  }

  const conversation = await prisma.conversation.findFirst({
    where: { id: conversationId, userId: user.id },
  });

  if (!conversation) {
    return;
  }

  await prisma.message.create({
    data: {
      content: message,
      sender: "USER",
      conversationId,
    },
  });

  await prisma.conversation.update({
    where: { id: conversationId },
    data: { updatedAt: new Date() },
  });

  revalidatePath("/dashboard/chat");
}

export async function expertReply(formData: FormData) {
  const user = await requireUser();
  if (user.role !== "EXPERT") {
    return;
  }

  const conversationId = String(formData.get("conversationId") || "");
  const message = String(formData.get("message") || "").trim();

  if (!conversationId || !message) {
    return;
  }

  await prisma.message.create({
    data: {
      content: message,
      sender: "EXPERT",
      conversationId,
    },
  });

  await prisma.conversation.update({
    where: { id: conversationId },
    data: { updatedAt: new Date() },
  });

  revalidatePath("/expert/conversations");
  revalidatePath("/dashboard/chat");
}

export async function bookCall(formData: FormData) {
  const user = await requireUser();
  const topic = String(formData.get("topic") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const scheduledFor = String(formData.get("scheduledFor") || "");
  const durationMins = Number(formData.get("durationMins") || 30);
  const expertId = String(formData.get("expertId") || "");

  if (!topic || !description || !scheduledFor) {
    return;
  }

  await prisma.booking.create({
    data: {
      topic,
      description,
      scheduledFor: new Date(scheduledFor),
      durationMins,
      userId: user.id,
      expertId: expertId || null,
    },
  });

  revalidatePath("/dashboard/bookings");
}

export async function submitValidationRequest(formData: FormData) {
  const user = await requireUser();
  const title = String(formData.get("title") || "").trim();
  const context = String(formData.get("context") || "").trim();
  const aiOutput = String(formData.get("aiOutput") || "").trim();
  const expertId = String(formData.get("expertId") || "");

  if (!title || !context || !aiOutput) {
    return;
  }

  await prisma.validationRequest.create({
    data: {
      title,
      context,
      aiOutput,
      userId: user.id,
      expertId: expertId || null,
    },
  });

  revalidatePath("/dashboard/requests");
}

export async function addFeedback(formData: FormData) {
  const user = await requireUser();
  if (user.role !== "EXPERT") {
    return;
  }

  const requestId = String(formData.get("requestId") || "");
  const content = String(formData.get("content") || "").trim();
  const improvementTips = String(formData.get("improvementTips") || "").trim();
  const rating = Number(formData.get("rating") || 0);

  if (!requestId || !content || !improvementTips) {
    return;
  }

  await prisma.feedback.create({
    data: {
      requestId,
      content,
      improvementTips,
      rating: rating || null,
      authorId: user.id,
    },
  });

  await prisma.validationRequest.update({
    where: { id: requestId },
    data: { status: "NEEDS_CHANGES", expertId: user.id },
  });

  revalidatePath("/expert/requests");
  revalidatePath("/dashboard/feedback");
}

export async function approveRequest(formData: FormData) {
  const user = await requireUser();
  if (user.role !== "EXPERT") {
    return;
  }

  const requestId = String(formData.get("requestId") || "");
  const summary = String(formData.get("summary") || "").trim();

  if (!requestId || !summary) {
    return;
  }

  await prisma.signOff.create({
    data: {
      requestId,
      summary,
      expertId: user.id,
    },
  });

  await prisma.validationRequest.update({
    where: { id: requestId },
    data: { status: "APPROVED", expertId: user.id },
  });

  revalidatePath("/expert/requests");
  revalidatePath("/dashboard/requests");
}

export async function becomeExpert(formData: FormData) {
  const user = await requireUser();
  const bio = String(formData.get("bio") || "").trim();
  const specialties = String(formData.get("specialties") || "").trim();
  const hourlyRate = Number(formData.get("hourlyRate") || 0);

  if (!bio || !specialties || !hourlyRate) {
    return;
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      role: "EXPERT",
      expertProfile: {
        upsert: {
          create: {
            bio,
            specialties,
            hourlyRate,
          },
          update: {
            bio,
            specialties,
            hourlyRate,
          },
        },
      },
    },
  });

  revalidatePath("/dashboard/profile");
  revalidatePath("/dashboard/bookings");
  revalidatePath("/dashboard/requests");
  revalidatePath("/expert");
}
